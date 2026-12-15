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

外掛程式設置對話方塊的視窗控制代碼。

`cb`

指定要複製到緩沖區的最大字元數，包括 NULL 字元。

`szVersion`

指針指向會接收文字的緩沖區。

## 返回值

返回值是一個能接收文字的緩沖區的必需大小。

## 備註

定義了 \_UNICODE 時，EP\_GET\_VERSION 被定義為 EP\_GET\_VERSIONW (szVersion 為 LPWSTR)，否則被定義為 EP\_GET\_VERSIONA (szVersion 為 LPSTR)。EmEditor 先發送 EP\_GET\_VERSIONW，如果外掛程式沒有返回版本，再發送 EP\_GET\_VERSIONA。如果兩者都沒有返回版本，EmEditor 會顯示外掛程式 DLL 的檔案版本。
