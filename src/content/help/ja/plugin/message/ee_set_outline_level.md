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

アウトラインのレベルを設定したい論理行を指定します。最初の行は 0 です。

`nLevel`

アウトラインのレベルを指定します。最初のレベルは 0、最大のレベルは 31 です。

## 戻り値

指定する論理行の以前のアウトラインのレベルを返します。エラーが発生すると -1 を返します。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合もエラーになります。

EmEditor のアウトライン バーまたはアウトライン ガイドが開いている場合は、EmEditor が自動的にレベルを計算し、設定したレベルを置き換えます。

## バージョン

Version 6.00 以上で利用できます。
