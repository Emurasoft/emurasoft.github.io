# Reset メソッド (Config オブジェクト)

構成のすべての設定を既定値に戻します。

### \[JavaScript\]

```javascript
object.Reset( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Reset [ strName ]
```

## パラメーター

`strName`

オプションです。リセットする既定の構成名を指定します。省略する場合は、現在の構成名の既定の構成が使用されます。名前が既定の構成に存在しない場合、エラーが発生します。

## 解説

このメソッドは、このオブジェクトの設定だけをリセットします。設定を適用するには、[Save](save) メソッドを呼び出してください。

## 例

### \[JavaScript\]

次の例では、確認のメッセージを表示してから、現在の構成をリセットします。

```javascript
cfg = document.Config;
if( confirm( "Reset the configuration " + cfg.Name + "?" ) ) {
	cfg.Reset();
	cfg.Save();
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
