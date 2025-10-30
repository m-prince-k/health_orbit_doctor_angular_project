import { Injectable } from '@angular/core';

/**
 * AudioConverterService
 * 
 * Handles client-side audio conversion and concatenation using Web Audio API.
 * Converts recorded audio chunks (WebM, MP4, etc.) to WAV format with proper
 * RIFF headers for guaranteed playback compatibility.
 * 
 * Key Features:
 * - Decodes audio chunks to PCM data using Web Audio API
 * - Concatenates multiple AudioBuffers accurately
 * - Creates valid WAV files with RIFF/WAVE headers
 * - Handles stereo/mono channel interleaving
 * - Cross-browser compatible (Chrome, Firefox, Safari, Edge)
 * - Works completely offline (client-side only)
 */
@Injectable({
  providedIn: 'root'
})
export class AudioConverterService {
  private audioContext: AudioContext | null = null;

  constructor() {
    // Initialize AudioContext lazily when needed
  }

  /**
   * Get or create AudioContext instance
   */
  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      console.log('[AudioConverter] AudioContext created:', {
        sampleRate: this.audioContext.sampleRate,
        state: this.audioContext.state
      });
    }
    return this.audioContext;
  }

  /**
   * Convert audio blob to AudioBuffer (decoded PCM data)
   * @param blob Audio blob to decode
   * @returns Promise resolving to AudioBuffer
   */
  async convertToAudioBuffer(blob: Blob): Promise<AudioBuffer> {
    const arrayBuffer = await blob.arrayBuffer();
    const audioContext = this.getAudioContext();
    
    try {
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      console.log('[AudioConverter] Decoded audio:', {
        duration: audioBuffer.duration.toFixed(2) + 's',
        channels: audioBuffer.numberOfChannels,
        sampleRate: audioBuffer.sampleRate,
        samples: audioBuffer.length
      });
      return audioBuffer;
    } catch (error) {
      console.error('[AudioConverter] Failed to decode audio:', error);
      throw new Error('Failed to decode audio data');
    }
  }

  /**
   * Concatenate multiple AudioBuffers into a single AudioBuffer
   * @param buffers Array of AudioBuffers to concatenate
   * @returns Single concatenated AudioBuffer
   */
  concatenateAudioBuffers(buffers: AudioBuffer[]): AudioBuffer {
    if (buffers.length === 0) {
      throw new Error('No audio buffers to concatenate');
    }

    if (buffers.length === 1) {
      return buffers[0];
    }

    // Use properties from first buffer
    const firstBuffer = buffers[0];
    const numberOfChannels = firstBuffer.numberOfChannels;
    const sampleRate = firstBuffer.sampleRate;
    
    // Calculate total length
    const totalLength = buffers.reduce((sum, buffer) => sum + buffer.length, 0);
    const totalDuration = buffers.reduce((sum, buffer) => sum + buffer.duration, 0);
    
    console.log('[AudioConverter] Concatenating buffers:', {
      count: buffers.length,
      totalSamples: totalLength,
      totalDuration: totalDuration.toFixed(1) + 's',
      channels: numberOfChannels,
      sampleRate: sampleRate
    });

    // Create new buffer with combined length
    const audioContext = this.getAudioContext();
    const concatenated = audioContext.createBuffer(
      numberOfChannels,
      totalLength,
      sampleRate
    );

    // Copy each buffer's channel data sequentially
    let offset = 0;
    for (const buffer of buffers) {
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        concatenated.getChannelData(channel).set(channelData, offset);
      }
      offset += buffer.length;
    }

    console.log('[AudioConverter] ✓ Concatenation complete:', {
      finalDuration: concatenated.duration.toFixed(1) + 's',
      finalSamples: concatenated.length
    });

    return concatenated;
  }

  /**
   * Convert AudioBuffer to WAV Blob with proper RIFF headers
   * @param audioBuffer AudioBuffer to convert
   * @returns WAV Blob
   */
  audioBufferToWav(audioBuffer: AudioBuffer): Blob {
    const numberOfChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const length = audioBuffer.length;
    const bitsPerSample = 16; // Use 16-bit PCM

    // Interleave channels (LRLRLR... for stereo)
    const interleaved = this.interleaveChannels(audioBuffer);

    // Create WAV file structure
    const wavData = this.createWavFile(
      interleaved,
      numberOfChannels,
      sampleRate,
      bitsPerSample
    );

    const blob = new Blob([wavData], { type: 'audio/wav' });
    
    console.log('[AudioConverter] WAV file created:', {
      channels: numberOfChannels,
      sampleRate: sampleRate + 'Hz',
      duration: audioBuffer.duration.toFixed(1) + 's',
      size: (blob.size / 1024 / 1024).toFixed(2) + ' MB',
      bitsPerSample: bitsPerSample
    });

    return blob;
  }

  /**
   * Interleave audio channels (for stereo: LRLRLR...)
   * @param audioBuffer AudioBuffer with channel data
   * @returns Float32Array with interleaved samples
   */
  private interleaveChannels(audioBuffer: AudioBuffer): Float32Array {
    const numberOfChannels = audioBuffer.numberOfChannels;
    const length = audioBuffer.length;
    const result = new Float32Array(length * numberOfChannels);

    // Get channel data
    const channels: Float32Array[] = [];
    for (let channel = 0; channel < numberOfChannels; channel++) {
      channels.push(audioBuffer.getChannelData(channel));
    }

    // Interleave: L R L R L R ...
    let offset = 0;
    for (let i = 0; i < length; i++) {
      for (let channel = 0; channel < numberOfChannels; channel++) {
        result[offset++] = channels[channel][i];
      }
    }

    return result;
  }

  /**
   * Create WAV file with RIFF headers
   * @param samples Interleaved audio samples
   * @param numberOfChannels Number of audio channels
   * @param sampleRate Sample rate in Hz
   * @param bitsPerSample Bits per sample (16)
   * @returns ArrayBuffer containing complete WAV file
   */
  private createWavFile(
    samples: Float32Array,
    numberOfChannels: number,
    sampleRate: number,
    bitsPerSample: number
  ): ArrayBuffer {
    const bytesPerSample = bitsPerSample / 8;
    const blockAlign = numberOfChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;
    const dataSize = samples.length * bytesPerSample;
    const fileSize = 44 + dataSize; // 44 bytes for WAV header

    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    // RIFF chunk descriptor
    this.writeString(view, 0, 'RIFF');
    view.setUint32(4, fileSize - 8, true); // File size - 8
    this.writeString(view, 8, 'WAVE');

    // fmt sub-chunk
    this.writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
    view.setUint16(20, 1, true); // AudioFormat (1 = PCM)
    view.setUint16(22, numberOfChannels, true); // NumChannels
    view.setUint32(24, sampleRate, true); // SampleRate
    view.setUint32(28, byteRate, true); // ByteRate
    view.setUint16(32, blockAlign, true); // BlockAlign
    view.setUint16(34, bitsPerSample, true); // BitsPerSample

    // data sub-chunk
    this.writeString(view, 36, 'data');
    view.setUint32(40, dataSize, true); // Subchunk2Size

    // Write PCM samples (convert float32 to int16)
    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const sample = Math.max(-1, Math.min(1, samples[i])); // Clamp to [-1, 1]
      const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7FFF; // Convert to 16-bit
      view.setInt16(offset, int16, true);
      offset += 2;
    }

    return buffer;
  }

  /**
   * Write string to DataView (for RIFF headers)
   * @param view DataView to write to
   * @param offset Byte offset
   * @param string String to write
   */
  private writeString(view: DataView, offset: number, string: string): void {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }

  /**
   * Convert multiple audio blobs to a single WAV file
   * Main entry point for converting recorded chunks to WAV
   * @param blobs Array of audio blobs (WebM, MP4, etc.)
   * @returns Promise resolving to WAV Blob
   */
  async convertBlobsToWav(blobs: Blob[]): Promise<Blob> {
    console.log('[AudioConverter] ===== WAV CONVERSION START =====');
    console.log('[AudioConverter] Converting', blobs.length, 'chunks to WAV format');

    if (blobs.length === 0) {
      throw new Error('No audio blobs provided');
    }

    try {
      // Single blob - no need to concatenate, just convert
      if (blobs.length === 1) {
        console.log('[AudioConverter] Single chunk - converting directly to WAV');
        const audioBuffer = await this.convertToAudioBuffer(blobs[0]);
        const wavBlob = this.audioBufferToWav(audioBuffer);
        console.log('[AudioConverter] ===== WAV CONVERSION COMPLETE =====');
        return wavBlob;
      }

      // Multiple blobs - decode each, concatenate, then convert to WAV
      const audioBuffers: AudioBuffer[] = [];
      
      for (let i = 0; i < blobs.length; i++) {
        console.log(`[AudioConverter] Decoding chunk ${i + 1}/${blobs.length}...`);
        const audioBuffer = await this.convertToAudioBuffer(blobs[i]);
        audioBuffers.push(audioBuffer);
      }

      // Concatenate all buffers
      console.log('[AudioConverter] Concatenating', audioBuffers.length, 'buffers...');
      const concatenatedBuffer = this.concatenateAudioBuffers(audioBuffers);

      // Convert to WAV
      console.log('[AudioConverter] Converting concatenated audio to WAV...');
      const wavBlob = this.audioBufferToWav(concatenatedBuffer);

      console.log('[AudioConverter] ===== WAV CONVERSION COMPLETE =====');
      console.log('[AudioConverter] ✓ Final WAV file:', {
        duration: concatenatedBuffer.duration.toFixed(1) + 's',
        size: (wavBlob.size / 1024 / 1024).toFixed(2) + ' MB'
      });

      return wavBlob;
    } catch (error) {
      console.error('[AudioConverter] Conversion failed:', error);
      throw error;
    }
  }

  /**
   * Cleanup resources
   */
  cleanup(): void {
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
      this.audioContext = null;
      console.log('[AudioConverter] AudioContext closed');
    }
  }
}

