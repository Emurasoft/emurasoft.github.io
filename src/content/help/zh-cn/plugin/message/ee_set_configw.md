# EE\_SET\_CONFIGW

变更为一个用 Unicode 字符串指定的配置。你能明确地发送该消息或用
[Editor\_SetConfigW](../macro/editor_setconfigw)
内联函数或 [Editor\_DocSetConfigW](../macro/editor_docsetconfigw) 内联函数。

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 参数

`iDoc`

指定目标文档的标签页的索引。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。应当在 wParam 的高字处指定一个以 1 为基准的索引。如果 wParam 的高字处指定了 0，那么当前活动的文档就会成为目标文档。

`szConfigName`

用 Unicode 字符串指定一个配置。

## 返回值

如果配置存在并被选择，返回 TRUE。否则，返回 FALSE。

## 支持版本

支持 EmEditor 3.00 或之后的版本。然而，iDoc 参数支持 EmEditor 5.00 或之后的版本。
