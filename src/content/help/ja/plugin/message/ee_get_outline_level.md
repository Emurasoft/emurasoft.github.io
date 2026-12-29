# EE\_GET\_OUTLINE\_LEVEL

指定する論理行のアウトラインのレベルを取得します。このメッセージを直接送るか、または
[Editor\_GetOutlineLevel インライン関数](../macro/editor_getoutlinelevel) を使うことができます。

```cpp
EE_GET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = 0;
```

## パラメーター

`nLogicalLine`

アウトラインのレベルを取得したい論理行を指定します。最初の行は 0 です。

## 戻り値

指定する論理行のアウトラインのレベルを返します。エラーが発生すると -1 を返します。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合もエラーになります。

## バージョン

EmEditor Professional Version 6.00 以上で利用できます。
