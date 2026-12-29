# EP\_GET\_VERSION

檢索外掛程式版本。

```
EP_GET_VERSION
hwnd = hwndParent;
wParam = cb;
lParam = szVersion;
```

## 參數

`hwndParent`

外掛程式設定對話方塊的視窗控制代碼。

`cb`

指定要複製到緩衝區的最大字元數，包括 NULL 字元。

`szVersion`

指標指向會接收文字的緩衝區。

## 返回值

返回值是一個能接收文字的緩衝區的必需大小。

## 備註

定義了 \_UNICODE 時，EP\_GET\_VERSION 被定義為 EP\_GET\_VERSIONW (szVersion 為 LPWSTR)，否則被定義為 EP\_GET\_VERSIONA (szVersion 為 LPSTR)。EmEditor 先傳送 EP\_GET\_VERSIONW，如果外掛程式沒有返回版本，再傳送 EP\_GET\_VERSIONA。如果兩者都沒有返回版本，EmEditor 會顯示外掛程式 DLL 的檔案版本。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_IDS_VER`。請參閱[所需的成員變數](../member_variables/index)。

如需不使用框架的範例，請參閱[不使用框架的外掛程式 (教學)](../tutorial/no_framework)。
