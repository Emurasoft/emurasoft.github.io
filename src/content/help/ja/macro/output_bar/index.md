# OutputBar オブジェクト

このオブジェクトは、アウトプット バーを表します。マクロの結果を表示するために使用できます。使用するには、`OutputBar` と書きます。[結果を表示する (チュートリアル)](../tutorial/tutorial_output)も参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CurrentDirectory`](current_directory) | アウトプット バーにカレント ディレクトリを設定します。 |
| [`Text`](text) | アウトプット バー内のすべてのテキストを取得します。 |
| [`Visible`](visible) | アウトプット バーを表示、または非表示にします。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Clear`](clear) | アウトプット バーの中身をクリアします。 |
| [`SetFocus`](set_focus) | アウトプット バーにキーボード フォーカスを設定します。 |
| [`write`](write) | アウトプット バーに文字列を追加します。 |
| [`writeln`](writeln) | アウトプット バーに文字列と改行コードを追加します。 |

## 例

### \[JavaScript\]

```javascript
OutputBar.Clear();
OutputBar.writeln( "Hello!" );
OutputBar.Visible = true;
OutputBar.SetFocus();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
OutputBar.writeln "Hello!"
OutputBar.Visible = True
OutputBar.SetFocus
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
clear
current_directory
set_focus
text
visible
write
writeln
```
