# Reset メソッド (Config オブジェクト)

現在の設定をリセットします。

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

オプションです。リセットする既定の設定名を指定します。省略する場合は、現在の設定名の既定の設定が使用されます。名前が既定の設定に存在しない場合、エラーが発生します。

## 解説

このメソッドは、このオブジェクトの設定だけをリセットします。設定を適用するには、[Save](save) メソッドを呼び出してください。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
