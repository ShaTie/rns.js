/**
 * Logging module matching Python Reticulum's log levels and format
 */

class RNSLog {
    // Log levels (matching Python Reticulum)
    static LOG_NONE     = -1;
    static LOG_CRITICAL = 0;
    static LOG_ERROR    = 1;
    static LOG_WARNING  = 2;
    static LOG_NOTICE   = 3;
    static LOG_INFO     = 4;
    static LOG_VERBOSE  = 5;
    static LOG_DEBUG    = 6;
    static LOG_EXTREME  = 7;

    static loglevel = RNSLog.LOG_NOTICE;

    /**
     * Set the log level
     * @param level - One of the LOG_* constants
     */
    static setLogLevel(level) {
        RNSLog.loglevel = level;
    }

    /**
     * Log a message at specified level
     * @param message - Message to log
     * @param level - Log level (default: LOG_DEBUG)
     */
    static log(message, level = RNSLog.LOG_DEBUG) {
        if (level > RNSLog.loglevel) {
            return;
        }

        const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 23);
        const levelStr = RNSLog.getLevelString(level);
        const color = RNSLog.getLevelColor(level);

        // Format: [timestamp] [LEVEL] message
        console.log(`${color}[${timestamp}] [${levelStr}] ${message}\x1b[0m`);
    }

    static getLevelString(level) {
        switch (level) {
            case RNSLog.LOG_CRITICAL: return "CRITICAL";
            case RNSLog.LOG_ERROR:    return "ERROR   ";
            case RNSLog.LOG_WARNING:  return "WARNING ";
            case RNSLog.LOG_NOTICE:   return "NOTICE  ";
            case RNSLog.LOG_INFO:     return "INFO    ";
            case RNSLog.LOG_VERBOSE:  return "VERBOSE ";
            case RNSLog.LOG_DEBUG:    return "DEBUG   ";
            case RNSLog.LOG_EXTREME:  return "EXTREME ";
            default:                  return "UNKNOWN ";
        }
    }

    static getLevelColor(level) {
        switch (level) {
            case RNSLog.LOG_CRITICAL: return "\x1b[91m"; // Bright red
            case RNSLog.LOG_ERROR:    return "\x1b[31m"; // Red
            case RNSLog.LOG_WARNING:  return "\x1b[33m"; // Yellow
            case RNSLog.LOG_NOTICE:   return "\x1b[94m"; // Bright blue
            case RNSLog.LOG_INFO:     return "\x1b[92m"; // Bright green
            case RNSLog.LOG_VERBOSE:  return "\x1b[36m"; // Cyan
            case RNSLog.LOG_DEBUG:    return "\x1b[90m"; // Gray
            case RNSLog.LOG_EXTREME:  return "\x1b[35m"; // Magenta
            default:                  return "\x1b[0m";  // Reset
        }
    }

    // Convenience methods
    static critical(message) { RNSLog.log(message, RNSLog.LOG_CRITICAL); }
    static error(message)    { RNSLog.log(message, RNSLog.LOG_ERROR); }
    static warning(message)  { RNSLog.log(message, RNSLog.LOG_WARNING); }
    static notice(message)   { RNSLog.log(message, RNSLog.LOG_NOTICE); }
    static info(message)     { RNSLog.log(message, RNSLog.LOG_INFO); }
    static verbose(message)  { RNSLog.log(message, RNSLog.LOG_VERBOSE); }
    static debug(message)    { RNSLog.log(message, RNSLog.LOG_DEBUG); }
    static extreme(message)  { RNSLog.log(message, RNSLog.LOG_EXTREME); }
}

export default RNSLog;
