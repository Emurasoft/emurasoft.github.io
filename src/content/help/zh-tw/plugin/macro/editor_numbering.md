# Editor\_Numbering

在游標位置或垂直選取處，插入編號。您能直接用該內嵌函式或明確地傳送 [EE\_NUMBERING](../message/ee_numbering) 訊息。

```cpp
HRESULT Editor_Numbering( HWND hwnd, LPCWSTR pszFirst, LPCWSTR pszInc, INT64 nMaxLines, UINT nFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszFirst`

指定要在第一行插入的初始值或字元。此值必須採用 `nFlags` 指定的進位形式。值的前後可以有文字，這些文字會插入到每一行，例如十進位形式的 `Item 01:`。如果值以 0 開頭，則會補零以保持位數。此值不能是 NULL。

`pszInc`

指定十進位形式的增量。這是第一行和第二行之間的值的變化。此值不能是 NULL。

`nMaxLines`

指定要插入的行數。此值必須大於 0。如果有垂直選取或多重選取，數字會插入到選取的行中，除此之外不會使用此值。

`nFlags`

您可以指定以下值的組合。

| 值 | 含義 |
| --- | --- |
| NUM\_FLAG\_CAPITAL\_LETTERS | 以大寫字母插入十六進位值。 |
| NUM\_FLAG\_SKIP\_EMPTY\_LINES | 在空行後繼續編號，而不會在垂直選取模式或多重選取模式期間對空行進行編號。 |
| NUM\_FLAG\_RESTART\_NUM\_EMPTY | 在垂直選取模式或多重選取模式下，編號在空行後將從第一個值重新開始。 |
| NUM\_FLAG\_RESTART\_NUM\_DISCONTINUOUS | 在多重選取模式下，編號將在不連續的行處從第一個值重新開始。 |
| NUM\_FLAG\_DECIMAL | 以十進位形式插入數字。 |
| NUM\_FLAG\_HEXADECIMAL | 以十六進位形式插入數字。 |
| NUM\_FLAG\_OCTAL | 以八進位形式插入數字。 |
| NUM\_FLAG\_BINARY | 以二進位形式插入數字。 |
| NUM\_FLAG\_OTHER | 插入字元而不是數字。從 `pszFirst` 參數中指定的字元開始，此選項插入用在 `pszInc` 參數中指定的 Unicode 值的增量的連續字元。每行只能插入一個字元。 |

只能指定 NUM\_FLAG\_DECIMAL、NUM\_FLAG\_HEXADECIMAL、NUM\_FLAG\_OCTAL、NUM\_FLAG\_BINARY 和 NUM\_FLAG\_OTHER 其中之一。

## 返回值

返回值是 HRESULT：如果訊息成功，為 S\_OK (0)，如果失敗，則為錯誤值。

## 範例

以下範例會在游標位置插入從 `001` 到 `010` 的十個數字，每行一個。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Numbering( hwndView, L"001", L"1", 10, NUM_FLAG_DECIMAL );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 19.1 或之後的版本。
