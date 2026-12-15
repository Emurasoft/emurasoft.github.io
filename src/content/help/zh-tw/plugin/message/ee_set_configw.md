# EE\_SET\_CONFIGW

變更為一個用 Unicode 字符串指定的配置。您能明確地發送該消息或用
[Editor\_SetConfigW](../macro/editor_setconfigw)
內嵌函式或 [Editor\_DocSetConfigW](../macro/editor_docsetconfigw) 內嵌函式。

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那么目前使用中的文件就會成為目標文件。

`szConfigName`

用 Unicode 字符串指定一個配置。

## 返回值

如果配置存在並已被選取，返回 TRUE。否則，返回 FALSE。
