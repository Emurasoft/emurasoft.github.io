# MonitorInterval Property (FileProp Object)

This setting has no effect in Version 22.5 or later. EmEditor gets a message from Windows when a file changes, so it does not need an interval.

### \[JavaScript\]

```javascript
n = object.MonitorInterval;
object.MonitorInterval = n;
```

### \[VBScript\]

```vbscript
n = object.MonitorInterval
object.MonitorInterval = n
```

## Parameters

`n`

Specifies a value from 1 to 255. An error occurs if the value is outside this range.

## Version

Supported on EmEditor Professional Version 7.00 or later.
