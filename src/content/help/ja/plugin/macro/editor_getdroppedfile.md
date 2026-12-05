# Editor\_GetDroppedFile

最近ドロップされたファイルを取得します。このインライン関数を使うか、または

[EE\_GET\_DROPPED\_FILE メッセージ](../message/ee_get_dropped_file) を直接送ることができます。

```cpp
Editor_GetDroppedFile( HWND _hwnd_, int _nIndex_, LPWSTR
_pszBuf_ );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nIndex`

ドロップされたファイルのインデックスを指定します。0 を基底とするインデックスを指定します。-1 を指定すると、ドロップされたファイルの数を取得します。

`pszBuf`

ドロップされたファイル名を取得するバッファーを指定します。バッファー サイズは、MAX\_PATH の文字数である必要があります。nIndex に -1
を指定した場合、このパラメーターには NULL を指定することができます。

## 戻り値

指定したインデックスのドロップされたファイルが存在する場合は 0 以外の値を返します。nIndex に -1
を指定すると、ドロップされたファイルの数を取得します。

## バージョン

EmEditor Version 8.00 以上で利用できます。
