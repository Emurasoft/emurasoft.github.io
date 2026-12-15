# GetEnv 메서드 (Shell 개체)

환경 변수를 검색합니다.

### \[JavaScript\]

```javascript
str = shell.GetEnv( strName );
```

### \[VBScript\]

```vbscript
str = shell.GetEnv( strName )
```

## 매개 변수

`strName`

환경 변수의 이름입니다.

## 예시

### \[JavaScript\]

```javascript
str = shell.GetEnv( "OPENAI_API_KEY" );
```

### \[VBScript\]

```vbscript
str = shell.GetEnv( "OPENAI_API_KEY" )
```

## 반환 값

지정한 환경 변수의 내용을 반환합니다.

## 버전

EmEditor Professional 버전 24.0 이상에서 지원됩니다.
