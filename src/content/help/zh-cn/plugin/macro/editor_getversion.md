# Editor\_GetVersion

返回版本号。你能直接用该内联函数或明确地发送 [EE\_GET\_VERSION](../message/ee_get_version)
消息。

```cpp
Editor_GetVersion( HWND hwnd );
Editor_GetVersionEx( HWND hwnd, int* pnProductType );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pnProductType`

指定一个指针指向整数值。这个消息返回下列值之一。

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_STD | EmEditor Standard |

## 返回值

返回被乘以 10000 的版本号。例如，如果版本号是25.1.907，返回值将是251907。
