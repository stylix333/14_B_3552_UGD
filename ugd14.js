class InfoLog {
    constructor(message) {
        this.level = "INFO"
        this.message = message
    }
}

class WarningLog {
    constructor(message) {
        this.level = "WARNING"
        this.message = message
    }
}

class ErrorLog {
    constructor(message) {
        this.level = "ERROR"
        this.message = message
    }
}

class LogFactory {
    static createLog(level, message) {
        if (!message || message.trim() === "") {
            throw new Error("Message cannot be empty!")
        }

        switch (level.toUpperCase()) {
            case "INFO":
                return new InfoLog(message)

            case "WARNING":
                return new WarningLog(message)

            case "ERROR":
                return new ErrorLog(message)

            default:
                throw new Error("Unknown log level!")
        }
    }
}

class AppLogger {
    static instance

    constructor() {
        if (AppLogger.instance) {
            return AppLogger.instance
        }

        this.logs = [];
        AppLogger.instance = this
    }

    add(level, message) {
        const log = LogFactory.createLog(level, message);
        this.logs.push(log)
    }

    print() {
        this.logs.forEach((log, index) => {
            console.log(
                `#${index + 1} [${log.level}] ${log.message}`
            )
        })
    }

    getSummary() {
        const summary = {
            INFO: 0,
            WARNING: 0,
            ERROR: 0
        }

        this.logs.forEach(log => {
            summary[log.level]++
        })

        return summary
    }

    getErrors() {
        return this.logs
            .filter(log => log.level === "ERROR")
            .map(log => log.message)
    }
}
const l1 = new AppLogger()
const l2 = new AppLogger()

console.log("Logger sama:", l1 === l2)

l1.add("info", "Server started")
l2.add("WARNING", "Memory usage 85%")
l1.add("error", "Database timeout")
l2.add("info", "Retry connection")

try {
    LogFactory.createLog("debug", "Test")
} catch (error) {
    console.log("Error:", error.message)
}

try {
    LogFactory.createLog("info", "")
} catch (error) {
    console.log("Error:", error.message)
}

l1.print()
console.log(l2.getSummary())
console.log(l1.getErrors())