# Editor\_GetLineW

檢索指定行的 Unicode 文字。您能直接用該內嵌函式或明確地發送
[EE\_GET\_LINEW](../message/ee_get_linew) 消息。

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`pGetLineInfo`

指標至 [GET\_LINE\_INFO](../structure/get_line_info) 結構。

`szString`

指標至會接收文字的緩沖區。

`hDoc`

指定目標文件的控點。

`yLine`

指定要檢索的文字的行號。

`pBuf`

指針指向將接收文字的緩沖區。

`cchBuf`

指定要複製到由 `pBuf` 參數指定的緩沖區的最大字元數。如果指定 0，則返回值是可以接收文字的緩沖區所需的大小（以字元為單位）。

`flags`

該參數的低字是以下值的組合。

|     |     |
| --- | --- |
| FLAG\_LOGICAL | 通過邏輯座標 `yLine` 指定 `yLine` 欄位。 |
| FLAG\_WITH\_CRLF | 在文字中添加返回碼。 |

該參數的高字會被忽略。目標文件由 `hDoc` 參數指定。

`byteCrLf`

不使用此參數。由於此參數是以值傳遞，此多載無法檢索該行的換行符號。若要檢索換行符號，請使用帶有 [GET\_LINE\_INFO](../structure/get_line_info) 結構的多載，並在其 `flags` 成員中指定 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE。

## 返回值

如果 `cchBuf` 為零，則返回值是以字元為單位的，可以接收文字的緩沖區所需的大小。如果 `cchBuf` 非零，則不使用返回值。
