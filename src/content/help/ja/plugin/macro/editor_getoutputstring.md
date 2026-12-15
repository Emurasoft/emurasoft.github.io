# Editor\_GetOutputString

アウトプット バーにあるテキストを取得します。このインライン関数を使うか、または [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string) メッセージを直接送ることができます。

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`cchBuf`

終端 NULL 文字を含めた文字のバッファーのサイズを指定します。

`pBuf`

テキストを格納するバッファーへのポインターを指定します。

## 戻り値

`cchBuf` が 0 または `pBuf` が NULL の場合、戻り値は、テキストを取得するために必要なバッファーのサイズ (終端 NULL 文字を含めた文字数) になります。それ以外の場合、戻り値は、コピーした文字数 (終端 NULL 文字を含む) になります。アウトプット バーが作成されていない場合、戻り値は 0 になります。

## バージョン

Version 9.00 以上で利用できます。
