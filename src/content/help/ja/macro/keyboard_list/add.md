# Add メソッド (KeyboardList コレクション)

ショートカット キーを追加します。

### \[JavaScript\]

```javascript
list.Add( nKey, nFlags, nCommand );
```

### \[VBScript\]

```vbscript
list.Add nKey, nFlags, nCommand
```

## パラメーター

`nKey`

追加するアイテムのキーを指定します。

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeVirtualKey | オブジェクトの Key プロパティは、仮想キー コードであることを示します。このフラグが指定されていない場合、Key プロパティは文字コードを示すことになります。 |
| eeShift | SHIFT キーを押しながら、指定するキーを押すことを示します。 |
| eeCtrl | CTRL キーを押しながら、指定するキーを押すことを示します。 |
| eeAlt | ALT キーを押しながら、指定するキーを押すことを示します。 |

`nCommand`

追加するアイテムのコマンド  ID を指定します。

## 注意

同じキーとフラグのアイテムが既に存在する場合、このメソッドはアイテムを追加せずに、そのアイテムのコマンドを変更します。

## 例

### \[JavaScript\]

次の例では、\[名前を付けて保存\] コマンドに Ctrl+Shift+F11 を割り当てます。0x7A は F11 の仮想キー コード、4100 はコマンドの ID です。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
