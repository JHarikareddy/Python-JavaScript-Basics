def get_sla_hours(priority):
#For 1,2,3,4 priorities we print corresponding sla hours 
    if(priority==1):
        return "P1 -> 4"
    elif(priority==2):
        return "P2 -> 8"
    elif(priority==3):
        return "P3 -> 24"
    elif(priority==4):
        return "P4 -> 72"
#invalid priority then print -1
    else:
        return -1
        
print(get_sla_hours(1))
print(get_sla_hours(2))
print(get_sla_hours(9))
print(get_sla_hours(4))
print(get_sla_hours(3))
