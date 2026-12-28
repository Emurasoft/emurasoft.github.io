# GetUnicodeName 메서드 (Editor 개체)

지정한 문자 또는 문자열의 유니코드 이름을 검색합니다.

### \[JavaScript\]

```javascript
strName = editor.GetUnicodeName( strChar );
```

### \[VBScript\]

```vbscript
strName = editor.GetUnicodeName( strChar )
```

## 매개 변수

`strChar`

원본 문자 또는 문자열을 지정합니다.

## 반환 값

반환 값은 지정한 문자 또는 문자열의 유니코드 이름입니다.

## 예시

### \[JavaScript\]

다음 예시는 "A"의 Unicode 이름을 표시합니다.

```javascript
alert( editor.GetUnicodeName( "A" ) );
```

## 버전

EmEditor Professional 버전 19.1 이상에서 지원됩니다.
