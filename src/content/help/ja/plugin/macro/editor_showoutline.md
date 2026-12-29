# Editor\_ShowOutline

アウトラインを表示または非表示に設定します。このインライン関数を使うか、または [EE\_SHOW\_OUTLINE](../message/ee_show_outline) メッセージを直接送ることができます。

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | アウトラインを表示します。 |
| SHOW\_OUTLINE\_HIDE | アウトラインを非表示に設定します。 |

## 戻り値

戻り値は利用されません。

ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) の場合、または高速ビュー モードの場合は、何も起こりません。

この設定は保存されません。別の文書がアクティブになると、EmEditor は再び構成の設定を使用します。アウトラインの表示を維持するには、EVENT\_DOC\_SEL\_CHANGED でこの関数を呼び出してください。

## 例

次の例では、アウトライン ガイドを表示し、プラグインをもう一度実行すると非表示にします。

```cpp
static bool s_bShow = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bShow = !s_bShow;
	Editor_ShowOutline( hwndView, s_bShow ? SHOW_OUTLINE_SHOW : SHOW_OUTLINE_HIDE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 6.00 以上で利用できます。
