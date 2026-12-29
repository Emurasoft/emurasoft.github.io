# 設定を取得、変更する (チュートリアル)

## 構成の設定

[`Config` オブジェクト](../config/index)には、[構成のプロパティ](../../dlg/properties/index)の設定が含まれています。次のマクロは、現在の構成のタブのサイズを変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

各設定に対応するプロパティについては、[構成のすべての設定](../config/settings_list)を参照してください。

次のマクロは、すべての構成を変更します。

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Indent.TabColumns = 2;
	cfg.Save();
}
```

すべての構成を変更する前に、[\[インポートとエクスポート\] コマンド](../../howto/customize/config_backup)で設定を保存してください。

現在の文書の構成を変更するには、構成の名前を指定します。

```javascript
document.ConfigName = "JavaScript";
```

## マクロ独自の値

マクロは、次回の実行時に使用する値を保存できます。`eeRegEmEditorUsers` と、マクロの名前を指定します。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
n++;
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n );
status = "実行回数: " + n + " 回";
```

文字列の場合は、[`GetProfileString`](../editor/getprofilestring) メソッドと [`WriteProfileString`](../editor/writeprofilestring) メソッドを使用します。
