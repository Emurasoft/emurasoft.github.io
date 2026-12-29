# EP\_GET\_STATUS\_MESSAGE

檢索用 \\n 與工具列提示文字合併的狀態列文字。

```
EP_GET_STATUS_MESSAGE
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## 參數

`hwndParent`

EmEditor 檢視的視窗控制代碼。這個值可以是 NULL。

`cch`

指定要複製到緩衝區的最大字元數，包括 NULL 字元。

`szText`

指標指向會接收文字的緩衝區。

## 返回值

返回值是一個能接收文字的緩衝區的必需大小。

## 備註

當 [GetStatusMessageID](../exports/index) 匯出函式返回零時，EmEditor 會傳送這個訊息。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_IDS_STATUS`。請參閱[所需的成員變數](../member_variables/index)。

如需不使用框架的範例，請參閱[不使用框架的外掛程式 (教學)](../tutorial/no_framework)。
