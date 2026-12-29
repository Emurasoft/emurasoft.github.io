# EE\_INSERT\_STRINGW

把一個 Unicode 字串插入到目前游標位置處。您能明確地傳送該訊息或用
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

| 值 | 含義 |
| --- | --- |
| OVERWRITE\_PER\_PROP | 插入或改寫取決於目前「插入/改寫」狀態。 |
| OVERWRITE\_INSERT | 總是插入，不改寫已存在的字串。 |
| OVERWRITE\_OVERWRITE | 覆寫游標之後與字串相同數目的字元，最多到行尾為止。如果選取了文字，會先刪除選取範圍，然後覆寫其後的字元。垂直選取和多重選取只會被取代。 |
| KEEP\_SOURCE\_RETURN\_TYPE | 保持在 szString 指定的換行方式 (僅 CR，僅 LF，或 CR 和 LF) 。 |
| KEEP\_DEST\_RETURN\_TYPE | 保持目標的換行方式 (僅 CR，僅 LF，或 CR 和 LF) 。 |
| INSERT\_STRING\_BSTR | `szString` 是 BSTR。其長度由 `SysStringLen` 取得，因此字串可以包含空字元。支援 23.1 或之後的版本。 |

`szString`

指定要被插入的字串。

## 返回值

即使文件是唯讀的而沒有插入任何內容，返回值也是 S\_OK。在快速檢視模式中，如果未啟用編輯，返回值為 E\_NOTIMPL，如果無法插入字串，則為其他錯誤值。如果指定了 INSERT\_STRING\_BSTR，而字串包含空字元且文件不是以二進位編碼開啟，則不插入任何內容，返回值為 E\_NULL\_FOUND。

## 支援版本

KEEP\_SOURCE\_RETURN\_TYPE 和 KEEP\_DEST\_RETURN\_TYPE 旗標都在 EmEditor 7.00 或之後的版本上支援。
