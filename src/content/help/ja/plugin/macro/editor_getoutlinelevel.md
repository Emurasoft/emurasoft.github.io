# Editor\_GetOutlineLevel

指定する論理行のアウトラインのレベルを取得します。このインライン関数を使うか、または
[EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) メッセージを直接送ることができます。

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogicalLine`

アウトラインのレベルを取得したい論理行を指定します。

## 戻り値

指定する論理行のアウトラインのレベルを返します。エラーが発生すると -1 を返します。非常に大きな文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合もエラーになります。

## バージョン

Version 6.00 以上で利用できます。
