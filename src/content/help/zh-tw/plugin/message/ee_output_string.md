# EE\_OUTPUT\_STRING

追加一個字串到輸出列中。您能明確地傳送該訊息或用 [Editor\_OutputString](../macro/editor_outputstring) 內嵌函式。

```cpp
EE_OUTPUT_STRING
wParam = nFlags;
lParam = (LPARAM) (LPCWSTR) szString;
```

## 參數

`nFlags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | 開啟輸出列。 |
| FLAG\_CLOSE\_OUTPUT | 關閉輸出列。 |
| FLAG\_FOCUS\_OUTPUT | 把鍵盤焦點設定到輸出列上。 |
| FLAG\_CLEAR\_OUTPUT | 清除輸出列中的內容。 |
| FLAG\_GREP\_OUTPUT | 把輸出列的內容當作「多檔尋找」的結果，因此按兩下一行會跳到該檔案和行。如果輸出列尚未開啟過，也不會自動換行。清除輸出列時，這個設定會被重設。 |

`szString`

指定要被追加的字串。如果您只想開啟、關閉或清除輸出列，此參數可以是 NULL。

## 返回值

如果訊息成功，返回值為非零值。如果訊息不成功，返回值為零。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
