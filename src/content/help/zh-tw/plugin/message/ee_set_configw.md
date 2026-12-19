# EE\_SET\_CONFIGW

變更為一個用 Unicode 字串指定的組態。您能明確地發送該消息或用
[Editor\_SetConfigW](../macro/editor_setconfigw)
內嵌函式或 [Editor\_DocSetConfigW](../macro/editor_docsetconfigw) 內嵌函式。

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那麼目前使用中的文件就會成為目標文件。

`szConfigName`

用 Unicode 字串指定一個組態。

## 返回值

如果組態存在並已被選取，返回 TRUE。否則，返回 FALSE。

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，iDoc 參數支援 EmEditor 5.00 或之後的版本。
