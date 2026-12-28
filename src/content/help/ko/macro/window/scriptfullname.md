# ScriptFullName 속성 (Window 개체)

현재 실행 중인 매크로 파일의 전체 경로와 파일 이름을 검색합니다.

### \[JavaScript\]

```javascript
str = ScriptFullName;
```

### \[VBScript\]

```vbscript
str = ScriptFullName
```

## 예시

### \[JavaScript\]

다음 예시는 실행 중인 매크로가 있는 폴더를 표시합니다.

```javascript
str = ScriptFullName;
alert( str.substr( 0, str.lastIndexOf( "\\" ) ) );
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
