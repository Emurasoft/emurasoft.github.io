# Stderr 메서드 (Editor 개체)

표준 오류에 문자열을 씁니다.

### \[JavaScript\]

```javascript
editor.Stderr( str );
```

### \[VBScript\]

```vbscript
editor.Stderr str
```

## 매개 변수

`str`

표준 오류에 쓸 문자열을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 표준 오류에 메시지를 씁니다. 배치 파일에서 매크로를 실행할 때 유용합니다.

```javascript
editor.Stderr( "The file is empty.\r\n" );
```

## 버전

EmEditor Professional 버전 22.5 이상에서 지원됩니다.
