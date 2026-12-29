# EP\_PRE\_TRANSLATE\_MSG

Called before each Windows message is translated.

```
EP_PRE_TRANSLATE_MSG
hwnd = hwndView;
wParam = 0;
lParam = (LPARAM) (MSG*) pMsg;
```

## Parameters

`hwndView`

The window handle to the EmEditor view.

`pMsg`

Pointer to the window message before it is translated.

## Return Values

If the return value is TRUE, the message is not translated or dispatched any further, and it is not sent to the remaining plug-ins. If the return value is FALSE, EmEditor continues to process the message.

If you use the [framework](../framework/index), it calls the function `PreTranslateMessage` of your class when this message comes. For an example, see [Handling Keys (Tutorial)](../tutorial/keys).

## Version

Supported on Version 6.00 or later.
