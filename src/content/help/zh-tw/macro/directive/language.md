# \#language 指示詞 (Script 指示詞)

指定要使用的指令碼語言。透過此指示詞，可以使用 JavaScript 和 VBScript 以外的 ActiveScript 語言。此指示詞必須在指令碼最前面的幾行 (主程式碼之前) 指定。

```
#language = "_ScriptName_"
```

## 參數

`ScriptName`

透過 ProgID 指定指令碼語言。這個指令碼引擎必須在指令碼被使用前安裝。

## 範例

用不同的指令碼語言，插入 "Hello!" 到游標位置處。

### \[JavaScript (JScript)\]
```javascript
#language = "JScript"
document.write( "Hello!" );
```

### \[JavaScript (V8)\]
```javascript
#language = "V8"
document.write( "Hello!" );
```

### \[PerlScript\]
```perl
#language = "PerlScript"
$Window->document->write( 'Hello!' );
```

### \[PHPScript\]
```php
#language = "PHPScript"
$Window->document->write( "Hello!" );
```

### \[Python\]
```python
#language = "Python"
Window.document.write( 'Hello' );
```

### \[RubyScript\]
```ruby
#language = "RubyScript"
Window.document.write( "Hello!" );
```

### \[VBScript\]
```vbscript
#language = "VBScript"
document.write "Hello!"
```

如果您想要用上述語言之外的另一種語言，請執行登錄編輯程式 (regedit.exe) 並搜尋機碼 {F0B7A1A2-9847-11CF-8F20-00805F2CD064}。如果被搜尋的機碼在您想要的指令碼語言下，您就能找到那個語言的 ProgID。

## 備註

如果 JavaScript 和 VBScript 之外的指令碼語言被使用，巨集的常數則 (以 "ee" 開始) 不會被定義。要使用這些常數，您必須把這些常數指定為整數值。您能檢查這些值，例如，用 JavaScript 執行下面的一行:

```javascript
alert( eeEncodingSystemDefault );
```

這些常數值可能以後會被更改。

如果用 JavaScript 和 VBScript 之外的指令碼語言的話，巨集就不能被自動錄製。我們也無法提供有關如何編寫 JavaScript 和 VBScript 之外的指令碼語言的方法。

## 版本

支援 EmEditor 6.00 或之後的版本。
