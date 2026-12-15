# FolderExists 메서드 (Shell 개체)

지정한 폴더가 있으면 true를, 없으면 false를 반환합니다.

### \[JavaScript\]

```javascript
b = shell.FolderExists( strFolder );
```

### \[VBScript\]

```vbscript
b = shell.FolderExists( strFolder )
```

## 매개 변수

`strFolder`

존재 여부를 확인할 폴더의 이름입니다.

## 예시

### \[JavaScript\]

```javascript
b = shell.FolderExists( "C:\\\\Test\\\\folder" );
```

### \[VBScript\]

```vbscript
b = shell.FolderExists( "C:\\Test\\folder" )
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
