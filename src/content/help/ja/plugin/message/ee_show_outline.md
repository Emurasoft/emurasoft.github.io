# EE\_SHOW\_OUTLINE

アウトラインを表示または非表示に設定します。このメッセージを直接送るか、または
[Editor\_ShowOutline インライン関数](../macro/editor_showoutline) を使うことができます。

```cpp
EE_SHOW_OUTLINE
wParam = (WPARAM) (INT_PTR) nFlags;
lParam = 0;
```

## パラメーター

`nFlags`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | アウトラインを表示します。 |
| SHOW\_OUTLINE\_HIDE | アウトラインを非表示に設定します。 |

## 戻り値

戻り値は利用されません。

ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合は、何も起こりません。

この設定は保存されません。別の文書がアクティブになると、EmEditor は再び構成の設定を使用します。アウトラインの表示を維持するには、EVENT\_DOC\_SEL\_CHANGED でこのメッセージを送ってください。

## バージョン

EmEditor Professional Version 6.00 以上で利用できます。
