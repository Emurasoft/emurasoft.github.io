# write 메서드 (OutputBar 개체)

출력 모음에 문자열을 추가합니다.

### \[JavaScript\]

```javascript
OutputBar.write( str );
```

### \[VBScript\]

```vbscript
OutputBar.write str
```

## 매개 변수

`str`

추가할 문자열을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 출력 모음의 한 줄에 단어 세 개를 씁니다.

```javascript
OutputBar.Visible = true;
OutputBar.write( "one " );
OutputBar.write( "two " );
OutputBar.write( "three\r\n" );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
