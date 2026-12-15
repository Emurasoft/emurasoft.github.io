# Editor\_GetVersion

返回版本號。您能直接用該內嵌函式或明確地發送 [EE\_GET\_VERSION](../message/ee_get_version)
消息。

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`pnProductType`

指定一個指標至無符號整數值。這個消息返回下列值之一。

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 返回值

返回主版本號乘以 10000，加上次版本號乘以 1000，再加上版本號的第三部分所得的值。例如，如果版本號為 25.1.907，則返回值將為 251907。
