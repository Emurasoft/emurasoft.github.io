# Editor\_SetOutlineLevel

指定する論理行のアウトラインのレベルを設定します。このインライン関数を使うか、または
[EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) メッセージを直接送ることができます。

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogicalLine`

アウトラインのレベルを設定したい論理行を指定します。

`nLevel`

アウトラインのレベルを指定します。

## 戻り値

指定する論理行の以前のアウトラインのレベルを返します。エラーが発生すると -1 を返します。非常に大きな文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合もエラーになります。

## バージョン

Version 6.00 以上で利用できます。
