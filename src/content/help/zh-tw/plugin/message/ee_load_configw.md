# EE\_LOAD\_CONFIGW

重新載入由一個 Unicode 字串指定名稱的組態。您能明確地傳送該訊息或用
[Editor\_LoadConfigW](../macro/editor_loadconfigw)
內嵌函式。

使用 `WriteProfileBinary` 變更組態的設定之後，請呼叫此函式或傳送此訊息。EmEditor 的所有視窗隨後都會使用新的設定。如需範例，請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。

```cpp
EE_LOAD_CONFIGW
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 參數

`szConfigName`

指定要重新載入的組態名稱。

## 返回值

如果組態存在並已重新載入，返回 TRUE；如果組態不存在，返回 FALSE。
