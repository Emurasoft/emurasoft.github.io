# EE\_SET\_OUTLINE\_LEVEL

指定する論理行のアウトラインのレベルを設定します。このメッセージを直接送るか、または
[Editor\_SetOutlineLevel インライン関数](../macro/editor_setoutlinelevel) を使うことができます。

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## パラメーター

`nLogicalLine`

アウトラインのレベルを設定したい論理行を指定します。

`nLevel`

アウトラインのレベルを指定します。最大のレベルは 63 です。それより大きい値を指定すると 63 になります。

## 戻り値

指定する論理行の以前のアウトラインのレベルを返します。エラーが発生すると -1 を返します。非常に大きな文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合もエラーになります。

## バージョン

Version 6.00 以上で利用できます。
