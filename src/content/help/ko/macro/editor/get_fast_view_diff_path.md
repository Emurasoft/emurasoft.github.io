# GetFastViewDiffPath 메서드 (Editor 개체)

지정한 파일에 대한 빠른 보기 모드의 차이 파일 경로를 검색합니다.

### \[JavaScript\]

```javascript
strDiffPath = editor.GetFastViewDiffPath( strFile );
```

### \[VBScript\]

```vbscript
strDiffPath = editor.GetFastViewDiffPath( strFile )
```

## 매개 변수

`strFile`

파일의 경로를 지정합니다.

## 반환 값

빠른 보기 모드에서 파일의 편집 내용과 줄 위치를 저장하는 차이 파일의 경로를 반환합니다. 파일에 대한 차이 파일이 없으면 [**차이 저장** 명령](../../cmd/file/fast_view_save_diff)이 차이 파일을 저장할 경로를 반환하므로, 반환된 파일이 존재하지 않을 수 있습니다.

## 참고

차이 파일은 EmEditor의 로컬 애플리케이션 데이터 폴더에 있는 **FastView** 폴더에 저장됩니다. 자세한 내용은 [빠른 보기 모드에서 매우 큰 파일을 열고 편집하려면](../../howto/file/file_fast_view)을 참조하십시오.

## 예시

### \[JavaScript\]

```javascript
sDiff = editor.GetFastViewDiffPath( document.FullName );
fso = new ActiveXObject( "Scripting.FileSystemObject" );
if( fso.FileExists( sDiff ) )  alert( "The diff file exists: " + sDiff );
```

### \[VBScript\]

```vbscript
sDiff = editor.GetFastViewDiffPath( document.FullName )
Set fso = CreateObject( "Scripting.FileSystemObject" )
If fso.FileExists( sDiff ) Then alert( "The diff file exists: " & sDiff )
```

## 버전

EmEditor Professional 버전 26.4 이상에서 지원됩니다.
