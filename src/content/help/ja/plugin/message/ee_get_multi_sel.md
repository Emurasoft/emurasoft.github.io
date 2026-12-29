# EE\_GET\_MULTI\_SEL

複数選択が利用可能な場合、指定する選択の情報を取得します。このメッセージを直接送るか、または
[Editor\_GetMultiSel インライン関数](../macro/editor_getmultisel) を使うことができます。

```cpp
EE_GET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (SEL_INFO*) pSelInfo;
```

## パラメーター

`iSel`

情報を取得する選択のインデックスを指定します。-1 を指定すると、選択の個数を返します。

`pSelInfo`

[SEL\_INFO 構造体](../structure/sel_info) へのポインターを指定します。

## 戻り値

iSel に -1 を指定した場合、選択の個数を返します。そうでなければ、指定した選択に関する情報を返したら TRUE を返します。選択が複数選択モードでない場合、またはエラーが発生すると、FALSE を返します。

## バージョン

Version 13.00 以上で利用できます。
