# Editor\_SetStatusW

ステータスメッセージにUnicode文字列を設定します。このインライン関数を使うか、または
[EE\_SET\_STATUSW メッセージ](../message/ee_set_statusw) を直接送ることができます。

ステータス バーが非表示の場合は、何も起こりません。

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szStatus`

ステータスバーに表示するメッセージ文字列を指定します。

`nFlags`

STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING、STATUS\_FLAG\_ERROR のいずれかを指定します。STATUS\_FLAG\_ERASE\_SHORTLY と組み合わせることもできます。このパラメーターは、C++ でのみ利用できます。

| 値 | 説明 |
| --- | --- |
| STATUS\_FLAG\_NONE | メッセージを通常の色で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_MESSAGE | メッセージを既定の強調色で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_WARNING | メッセージを黄色の背景で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_ERROR | メッセージを赤色の背景で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | メッセージを約 1 秒間表示して消去します。Version 22.1.3 以上で利用できます。 |

## 戻り値

戻り値は利用されません。

## 例

次の例では、ステータス バーに警告を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
