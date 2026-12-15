# GetFileAttributes 메서드 (Shell 개체)

지정한 파일 또는 폴더의 특성을 반환합니다.

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( strFile );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( strFile )
```

## 매개 변수

`strFile`

특성을 검색할 파일 또는 폴더의 전체 경로와 이름입니다.

## 예시

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( "C:\Test\file.txt" )
```

## 반환 값

다음 값의 조합을 반환합니다.

|     |     |
| --- | --- |
| 값 | 설명 |
| 1 | 읽기 전용 |
| 2 | 숨김 |
| 4 | 시스템 |
| 16 | 디렉터리 |
| 32 | 보관 |
| 128 | 표준(다른 특성이 설정되어 있지 않음) |
| 256 | 임시 |
| 512 | 스파스 파일 |
| 1024 | 재분석 지점 |
| 2048 | 압축됨 |
| 4096 | 오프라인 |
| 8192 | 콘텐츠 인덱싱 안 함 |
| 16384 | 암호화됨 |

파일 또는 폴더가 없으면 오류가 발생합니다.

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
