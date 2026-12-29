# Add メソッド (NoWrapList コレクション)

行末で分割しない単語を追加します。

### \[JavaScript\]

```javascript
list.Add( sName, bEnabled );
```

### \[VBScript\]

```vbscript
list.Add sName, bEnabled
```

## パラメーター

`sName`

追加するアイテム名を指定します。

`bEnabled`

アイテムが有効かどうか指定します。

## 注意

同じ名前 (大文字と小文字を区別しない) のアイテムが既に存在する場合、このメソッドはアイテムを追加せずに、そのアイテムが有効かどうかを変更します。

## 例

### \[JavaScript\]

次の例では、行末で分割しない単語を追加します。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
