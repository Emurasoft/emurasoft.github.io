# Editor\_InsertW

把一個 Unicode 字串插入到目前的游標位置處。取決于目前的屬性，這可能會覆寫已存在的字串。您能直接用該內嵌函式或明確地發送
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
消息。

```cpp
void Editor_InsertW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`szString`

指定要插入的字串。

`bKeepDestReturnType`

指定保持目標換行方式 (僅 CR，僅 ?? 或 CR 以及 LF) 。當該參數被省略時，EmEditor 會保持在 szString 參數中指定的換行方式。

## 返回值

不使用返回值。

## 支持版本

bKeepDestReturnType 標志在 EmEditor 7.00 或之後的版本上支持。
