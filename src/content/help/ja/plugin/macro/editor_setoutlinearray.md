# Editor\_SetOutlineArray

指定する複数行のアウトラインのレベルを設定します。このインライン関数を使うか、または
[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) メッセージを直接送ることができます。

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nStartLine`

複数行の最初の行を指定します。

`nCount`

複数行の行数を指定します。

`pLevelData`

アウトライン レベルを指定する BYTE の配列を指定します。

## 戻り値

変更が無い場合には FALSE が返されます。それ以外では TRUE が返されます。非常に大きな文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) は変更されません。

## バージョン

Version 13 以上で利用できます。
