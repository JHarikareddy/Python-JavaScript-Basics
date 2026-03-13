def count_log_levels(logs):
    result = {}

    for line in logs:
        level = line.split(":")[0]   #splitting with ":" and taking first part like Error/Info/Warn
        
        if level in result:     #checking for level exist and increasing the count
            result[level] += 1      
        else:
            result[level] = 1   #not having earlier existence     

    return result


logs = ["ERROR: disk full", "INFO: started",
        "ERROR: timeout", "WARN: low memory"]

print(count_log_levels(logs))

