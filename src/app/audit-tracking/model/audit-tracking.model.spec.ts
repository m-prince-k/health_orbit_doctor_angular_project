import { LOGDATA, LOGRESPONSE, ACTIVITYLOGCOUNT, ACTIVITYCOUNT, STARTRECORDINGLOG, STOPRECORINGLOG, META, Trace, USER } from './audit-tracking.model';

describe('Audit Tracking Models', () => {
  describe('USER Interface', () => {
    it('should have correct structure', () => {
      const user: USER = {
        id: 1,
        full_name: 'John Doe',
        email: 'john@example.com'
      };

      expect(user.id).toBe(1);
      expect(user.full_name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
    });
  });

  describe('Trace Interface', () => {
    it('should have correct structure with all properties', () => {
      const trace: Trace = {
        file: 'test.php',
        line: 10,
        type: 'function',
        class: 'TestClass',
        function: 'testFunction'
      };

      expect(trace.file).toBe('test.php');
      expect(trace.line).toBe(10);
      expect(trace.type).toBe('function');
      expect(trace.class).toBe('TestClass');
      expect(trace.function).toBe('testFunction');
    });

    it('should have correct structure with minimal properties', () => {
      const trace: Trace = {
        function: 'testFunction'
      };

      expect(trace.function).toBe('testFunction');
      expect(trace.file).toBeUndefined();
      expect(trace.line).toBeUndefined();
      expect(trace.type).toBeUndefined();
      expect(trace.class).toBeUndefined();
    });
  });

  describe('META Interface', () => {
    it('should have correct structure', () => {
      const meta: META = {
        ip: '192.168.1.1',
        url: 'http://localhost:3000/api/v1/test',
        file: 'TestController.php',
        line: 45,
        trace: [],
        device: 'Chrome',
        message: 'Test message',
        user_id: 1
      };

      expect(meta.ip).toBe('192.168.1.1');
      expect(meta.url).toBe('http://localhost:3000/api/v1/test');
      expect(meta.file).toBe('TestController.php');
      expect(meta.line).toBe(45);
      expect(meta.trace).toEqual([]);
      expect(meta.device).toBe('Chrome');
      expect(meta.message).toBe('Test message');
      expect(meta.user_id).toBe(1);
    });
  });

  describe('LOGDATA Interface', () => {
    it('should have correct structure', () => {
      const logData: LOGDATA = {
        id: 1,
        user: {
          id: 1,
          full_name: 'John Doe',
          email: 'john@example.com'
        },
        action: 'login',
        event: 'User Login',
        before: [],
        after: [],
        meta: {
          ip: '192.168.1.1',
          url: 'http://localhost:3000/api/v1/login',
          file: 'AuthController.php',
          line: 45,
          trace: [],
          device: 'Chrome',
          message: 'User logged in successfully',
          user_id: 1
        },
        created_at: '2024-01-01T10:00:00Z',
        ip: '192.168.1.1',
        url: 'http://localhost:3000/api/v1/login',
        file: 'AuthController.php',
        line: 45,
        trace: [],
        device: 'Chrome',
        message: 'User logged in successfully',
        user_id: 1
      };

      expect(logData.id).toBe(1);
      expect(logData.user).toBeDefined();
      expect(logData.action).toBe('login');
      expect(logData.event).toBe('User Login');
      expect(logData.before).toEqual([]);
      expect(logData.after).toEqual([]);
      expect(logData.meta).toBeDefined();
      expect(logData.created_at).toBe('2024-01-01T10:00:00Z');
      expect(logData.ip).toBe('192.168.1.1');
      expect(logData.url).toBe('http://localhost:3000/api/v1/login');
      expect(logData.file).toBe('AuthController.php');
      expect(logData.line).toBe(45);
      expect(logData.trace).toEqual([]);
      expect(logData.device).toBe('Chrome');
      expect(logData.message).toBe('User logged in successfully');
      expect(logData.user_id).toBe(1);
    });
  });

  describe('LOGRESPONSE Interface', () => {
    it('should have correct structure', () => {
      const logResponse: LOGRESPONSE = {
        message: 'Logs retrieved successfully',
        status: 200,
        data: [],
        meta: {
          total: 0,
          per_page: 10,
          current_page: 1,
          last_page: 1
        }
      };

      expect(logResponse.message).toBe('Logs retrieved successfully');
      expect(logResponse.status).toBe(200);
      expect(logResponse.data).toEqual([]);
      expect(logResponse.meta).toBeDefined();
      expect(logResponse.meta.total).toBe(0);
      expect(logResponse.meta.per_page).toBe(10);
      expect(logResponse.meta.current_page).toBe(1);
      expect(logResponse.meta.last_page).toBe(1);
    });
  });

  describe('ACTIVITYCOUNT Interface', () => {
    it('should have correct structure', () => {
      const activityCount: ACTIVITYCOUNT = {
        login_count: 150,
        summary_generated: 89,
        transcription_generated: 45
      };

      expect(activityCount.login_count).toBe(150);
      expect(activityCount.summary_generated).toBe(89);
      expect(activityCount.transcription_generated).toBe(45);
    });
  });

  describe('ACTIVITYLOGCOUNT Interface', () => {
    it('should have correct structure', () => {
      const activityLogCount: ACTIVITYLOGCOUNT = {
        message: 'Activity count retrieved successfully',
        status: 200,
        data: {
          login_count: 150,
          summary_generated: 89,
          transcription_generated: 45
        }
      };

      expect(activityLogCount.message).toBe('Activity count retrieved successfully');
      expect(activityLogCount.status).toBe(200);
      expect(activityLogCount.data).toBeDefined();
      expect(activityLogCount.data.login_count).toBe(150);
      expect(activityLogCount.data.summary_generated).toBe(89);
      expect(activityLogCount.data.transcription_generated).toBe(45);
    });
  });

  describe('STARTRECORDINGLOG Interface', () => {
    it('should have correct structure', () => {
      const startRecordingLog: STARTRECORDINGLOG = {
        session_id: 'session123',
        start_timer: '2024-01-01T10:00:00Z'
      };

      expect(startRecordingLog.session_id).toBe('session123');
      expect(startRecordingLog.start_timer).toBe('2024-01-01T10:00:00Z');
    });
  });

  describe('STOPRECORINGLOG Interface', () => {
    it('should have correct structure', () => {
      const stopRecordingLog: STOPRECORINGLOG = {
        session_id: 'session123',
        stop_time: '2024-01-01T11:00:00Z'
      };

      expect(stopRecordingLog.session_id).toBe('session123');
      expect(stopRecordingLog.stop_time).toBe('2024-01-01T11:00:00Z');
    });
  });

  describe('Model Integration', () => {
    it('should work together in a complete log response', () => {
      const user: USER = {
        id: 1,
        full_name: 'John Doe',
        email: 'john@example.com'
      };

      const trace: Trace = {
        function: 'login',
        file: 'AuthController.php',
        line: 45
      };

      const meta: META = {
        ip: '192.168.1.1',
        url: 'http://localhost:3000/api/v1/login',
        file: 'AuthController.php',
        line: 45,
        trace: [trace],
        device: 'Chrome',
        message: 'User logged in successfully',
        user_id: 1
      };

      const logData: LOGDATA = {
        id: 1,
        user,
        action: 'login',
        event: 'User Login',
        before: [],
        after: [],
        meta,
        created_at: '2024-01-01T10:00:00Z',
        ip: '192.168.1.1',
        url: 'http://localhost:3000/api/v1/login',
        file: 'AuthController.php',
        line: 45,
        trace: [trace],
        device: 'Chrome',
        message: 'User logged in successfully',
        user_id: 1
      };

      const logResponse: LOGRESPONSE = {
        message: 'Logs retrieved successfully',
        status: 200,
        data: [logData],
        meta: {
          total: 1,
          per_page: 10,
          current_page: 1,
          last_page: 1
        }
      };

      expect(logResponse.data[0].user).toEqual(user);
      expect(logResponse.data[0].meta).toEqual(meta);
      expect(logResponse.data[0].meta.trace[0]).toEqual(trace);
    });
  });
}); 