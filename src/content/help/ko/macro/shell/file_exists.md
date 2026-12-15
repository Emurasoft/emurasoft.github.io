# FileExists 메서드 (Shell 개체)

지정한 파일이 있으면 true를, 없으면 false를 반환합니다.

### \[JavaScript\]

```javascript
b = shell.FileExists( strFile );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( strFile )
```

## 매개 변수

`strFile`

존재 여부를 확인할 파일의 이름입니다.

## 예시

### \[JavaScript\]

```javascript
b = shell.FileExists( "C:\\\\Test\\\\file.txt" );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( "C:\\Test\\file.txt" )
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
