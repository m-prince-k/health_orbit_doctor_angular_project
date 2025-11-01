import { Injectable } from '@angular/core';

/**
 * Stored chunk interface for IndexedDB
 */
export interface StoredAudioChunk {
  sessionId: string;
  chunkId: number;
  blob: Blob;
  metadata: {
    chunk_id: number;
    start_time: string;
    end_time: string;
    duration: number;
  };
  isLastChunk: boolean;
  timestamp: number;
  output_language: string;
}

/**
 * AudioOfflineStorageService
 * 
 * Manages local storage of audio chunks using IndexedDB when the internet
 * connection is lost. Provides methods to store, retrieve, and manage
 * audio chunks for offline recording scenarios.
 * 
 * Features:
 * - Stores audio chunks with metadata in IndexedDB
 * - Retrieves chunks in sequential order (by chunkId)
 * - Manages session-based storage
 * - Provides chunk count and cleanup methods
 * 
 * Database Structure:
 * - Database: "AudioChunksDB"
 * - Store: "audioChunks"
 * - Indexes: sessionId, chunkId, timestamp
 */
@Injectable({
  providedIn: 'root'
})
export class AudioOfflineStorageService {
  private readonly DB_NAME = 'AudioChunksDB';
  private readonly DB_VERSION = 1;
  private readonly STORE_NAME = 'audioChunks';
  
  private db: IDBDatabase | null = null;

  constructor() {
    this.initDatabase();
  }

  /**
   * Initialize IndexedDB database
   */
  private async initDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onerror = () => {
        console.error('[OfflineStorage] Failed to open database:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('[OfflineStorage] Database initialized successfully');
        resolve();
      };

      request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Create object store if it doesn't exist
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          const objectStore = db.createObjectStore(this.STORE_NAME, { 
            keyPath: 'id', 
            autoIncrement: true 
          });
          
          // Create indexes for efficient querying
          objectStore.createIndex('sessionId', 'sessionId', { unique: false });
          objectStore.createIndex('chunkId', 'chunkId', { unique: false });
          objectStore.createIndex('timestamp', 'timestamp', { unique: false });
          
          console.log('[OfflineStorage] Object store created with indexes');
        }
      };
    });
  }

  /**
   * Ensure database is ready
   */
  private async ensureDatabase(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.initDatabase();
    }
    if (!this.db) {
      throw new Error('Failed to initialize database');
    }
    return this.db;
  }

  /**
   * Store an audio chunk in IndexedDB
   * @param sessionId Session identifier
   * @param audioBlob Audio blob to store
   * @param chunkMetadata Chunk metadata
   * @param isLastChunk Whether this is the last chunk
   */
  async storeChunk(
    sessionId: string,
    audioBlob: Blob,
    chunkMetadata: {
      chunk_id: number;
      start_time: string;
      end_time: string;
      duration: number;
    },
    isLastChunk: boolean = false,
    output_language:string
  ): Promise<void> {
    const db = await this.ensureDatabase();
    
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.STORE_NAME], 'readwrite');
      const store = transaction.objectStore(this.STORE_NAME);
      
      const chunk: StoredAudioChunk = {
        sessionId,
        chunkId: chunkMetadata.chunk_id,
        blob: audioBlob,
        metadata: chunkMetadata,
        isLastChunk,
        timestamp: Date.now(),
        output_language: output_language
      };
      
      const request = store.add(chunk);
      
      request.onsuccess = () => {
        console.log(`[OfflineStorage] ✓ Chunk #${chunkMetadata.chunk_id} stored locally (${(audioBlob.size / 1024).toFixed(2)} KB)`);
        resolve();
      };
      
      request.onerror = () => {
        console.error('[OfflineStorage] Failed to store chunk:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * Get all chunks for a specific session in sequential order
   * @param sessionId Session identifier
   * @returns Array of stored chunks sorted by chunkId
   */
  async getChunksForSession(sessionId: string): Promise<StoredAudioChunk[]> {
    const db = await this.ensureDatabase();
    
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.STORE_NAME], 'readonly');
      const store = transaction.objectStore(this.STORE_NAME);
      const index = store.index('sessionId');
      
      const request = index.getAll(sessionId);
      
      request.onsuccess = () => {
        const chunks = request.result as StoredAudioChunk[];
        
        // Sort by chunkId to maintain sequential order
        chunks.sort((a, b) => a.chunkId - b.chunkId);
        
        console.log(`[OfflineStorage] Retrieved ${chunks.length} chunks for session ${sessionId}`);
        resolve(chunks);
      };
      
      request.onerror = () => {
        console.error('[OfflineStorage] Failed to retrieve chunks:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * Get count of stored chunks for a session
   * @param sessionId Session identifier
   * @returns Number of stored chunks
   */
  async getChunkCount(sessionId: string): Promise<number> {
    const chunks = await this.getChunksForSession(sessionId);
    return chunks.length;
  }

  /**
   * Delete a specific chunk from storage
   * @param chunkKey The key of the chunk to delete
   */
  async deleteChunk(chunkKey: IDBValidKey): Promise<void> {
    const db = await this.ensureDatabase();
    
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.STORE_NAME], 'readwrite');
      const store = transaction.objectStore(this.STORE_NAME);
      
      const request = store.delete(chunkKey);
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        console.error('[OfflineStorage] Failed to delete chunk:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * Clear all chunks for a specific session
   * @param sessionId Session identifier
   */
  async clearSession(sessionId: string): Promise<void> {
    const db = await this.ensureDatabase();
    
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.STORE_NAME], 'readwrite');
      const store = transaction.objectStore(this.STORE_NAME);
      const index = store.index('sessionId');
      
      const request = index.openCursor(IDBKeyRange.only(sessionId));
      
      request.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          console.log(`[OfflineStorage] ✓ Cleared all chunks for session ${sessionId}`);
          resolve();
        }
      };
      
      request.onerror = () => {
        console.error('[OfflineStorage] Failed to clear session:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * Clear all stored chunks (for all sessions)
   */
  async clearAll(): Promise<void> {
    const db = await this.ensureDatabase();
    
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([this.STORE_NAME], 'readwrite');
      const store = transaction.objectStore(this.STORE_NAME);
      
      const request = store.clear();
      
      request.onsuccess = () => {
        console.log('[OfflineStorage] ✓ Cleared all stored chunks');
        resolve();
      };
      
      request.onerror = () => {
        console.error('[OfflineStorage] Failed to clear all chunks:', request.error);
        reject(request.error);
      };
    });
  }

  /**
   * Get total storage size for a session (approximate)
   * @param sessionId Session identifier
   * @returns Size in bytes
   */
  async getSessionSize(sessionId: string): Promise<number> {
    const chunks = await this.getChunksForSession(sessionId);
    return chunks.reduce((total, chunk) => total + chunk.blob.size, 0);
  }
}

