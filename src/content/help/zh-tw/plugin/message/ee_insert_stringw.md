# EE\_INSERT\_STRINGW

把一個 Unicode 字符串插入到當前光標位置處。您能明確地發送該消息或用
[Editor\_InsertStringW 內嵌函式](../macro/editor_insertstringw)， [Editor\_InsertW 內嵌函式](../macro/editor_insertw)，或
[Editor\_OverwriteW](../macro/editor_overwritew) 內嵌函式。

```cpp
EE_INSERT_STRINGW
wParam = nInsertType;
lParam = (LPARAM) (LPCWSTR) szString;
```

## 參數

`nInsertType`

從如下值中指定一個組合。

|     |     |
| --- | --- |
| OVERWRITE\_PER\_PROP | 插入或改寫取決于當前「插入/改寫」狀態。 |
| OVERWRITE\_INSERT | 總是插入，不改寫已存在的字符串。 |
| OVERWRITE\_OVERWRITE | 總是改寫已存在的字符串。 |
| KEEP\_SOURCE\_RETURN\_TYPE | 保持在 szString 指定的換行方式 (僅 CR，僅 LF，或 CR 和 LF) 。 |
| KEEP\_DEST\_RETURN\_TYPE | 保持目標的換行方式 (僅 CR，僅 LF，或 CR 和 LF) 。 |
| INSERT\_STRING\_BSTR | `szString` 是 BSTR。其長度由 `SysStringLen` 取得，因此字符串可以包含空字符。 |

`szString`

指定要被插入的字符串。

## 返回值

返回值為 S\_OK。如果指定了 INSERT\_STRING\_BSTR，而字符串包含空字符且文檔不是以二進位編碼打開，則不插入任何內容，返回值為 E\_NULL\_FOUND。

## 支持版本

KEEP\_SOURCE\_RETURN\_TYPE 和 KEEP\_DEST\_RETURN\_TYPE 標志都在 EmEditor 7.00 或之後的版本上支持。
