# \#language 지시문 (스크립트 지시문)

사용할 스크립트 언어를 지정합니다. 이것을 지정하면 JavaScript와 VBScript 이외의 ActiveScript 언어를 사용할 수 있습니다. 이 지시문은 스크립트의 첫 부분, 주 코드보다 위에 지정해야 합니다.

```
#language = "_ScriptName_"
```

## 매개 변수

`ScriptName`

ProgID로 스크립트 언어를 지정합니다. 스크립트를 사용하기 전에 스크립트 엔진이 설치되어 있어야 합니다.

## 예시

여러 스크립트 언어를 사용하여 커서 위치에 "Hello!"를 삽입합니다.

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

위에 나열되지 않은 다른 언어를 사용하려면 레지스트리 편집기(regedit.exe)를 실행하고 {F0B7A1A2-9847-11CF-8F20-00805F2CD064} 키를 검색하십시오. 검색된 키가 원하는 스크립트 언어 아래에 있으면 해당 언어의 ProgID를 찾을 수 있습니다.

## 참고

JavaScript 또는 VBScript 이외의 스크립트 언어를 사용하면 매크로 상수("ee"로 시작)가 정의되지 않습니다. 이러한 상수를 사용하려면 정수 값으로 지정해야 합니다. 예를 들어 JavaScript로 다음 줄을 실행하여 이 값을 확인할 수 있습니다.

```javascript
alert( eeEncodingSystemDefault );
```

이러한 상수 값은 나중에 변경될 수 있습니다.

JavaScript와 VBScript 이외의 스크립트 언어로는 매크로를 자동으로 기록할 수 없습니다. JavaScript 또는 VBScript 이외의 스크립트 언어로 작성하는 방법은 지원되지 않습니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
