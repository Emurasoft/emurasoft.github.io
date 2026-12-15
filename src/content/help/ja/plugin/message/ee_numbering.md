# EE\_NUMBERING

カーソル位置または垂直選択に番号を挿入します。このメッセージを直接送るか、または
[Editor\_Numbering インライン関数](../macro/editor_numbering) を使うことができます。

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## パラメーター

`pNI`

[NUMBERING\_INFO 構造体](../structure/numbering_info) へのポインターを指定します。`cbSize` フィールドは sizeof(NUMBERING\_INFO) である必要があります。そうでない場合、このメッセージは何もせず 0 を返します。

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を、失敗するとエラー値を返します。

## バージョン

Version 19.1 以上で利用できます。
