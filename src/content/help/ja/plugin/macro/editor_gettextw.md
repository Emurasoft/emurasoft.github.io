# Editor\_GetTextW

文書のテキストを取得します。文書に含まれる UTF-16 文字が `0x7fffffff` 文字を超える場合、このテキストはその長さに切り詰められます。このインライン関数を使うか、または
[EE\_GET\_TEXTW メッセージ](../message/ee_get_textw) を直接送ることができます。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

`nBufferSize` が 0 の場合、終端のヌル文字を含めた、必要なバッファーのサイズを `WCHAR` 要素単位で返します。文書に `0x7fffffff` を超える UTF-16 コード単位が含まれている場合、戻り値は `0x80000000` になります。

`nBufferSize` が 0 以外の場合、終端のヌル文字を含めずに、バッファーにコピーされた `WCHAR` 要素の数を返します。

エラーが発生した場合、または文書を開いている途中、保存している途中、あるいは CSV の検証を実行している途中の場合は 0 を返します。
