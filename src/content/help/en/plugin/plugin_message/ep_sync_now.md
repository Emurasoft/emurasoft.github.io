# EP\_SYNC\_NOW

Instructs the plug-in to sync now if the sync feature is supported.

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## Parameters

`hwndView`

The window handle to the active EmEditor view.

`nFlags`

This flag can include a combination of the following values. SYNC\_FLAG\_SEND and SYNC\_FLAG\_RECEIVE cannot be specified at the same time.

| Value | Meaning |
| --- | --- |
| SYNC\_FLAG\_SEND | The plug-in should send the settings. |
| SYNC\_FLAG\_RECEIVE | The plug-in should receive the settings. |
| SYNC\_FLAG\_FORCE | With SYNC\_FLAG\_RECEIVE, the plug-in should receive the settings even if the settings file timestamp is old. With SYNC\_FLAG\_SEND, the plug-in should send the settings even if the settings in the sync folder are newer. |
| SYNC\_FLAG\_REFRESH\_UI | The plug-in should update UI after receiving the settings. |

## Return Values

The return value is ignored.

If you use the [framework](../framework/index), it calls the function `SyncNow` of your class when this message comes.

## Version

Supported on Version 20.9 or later.
