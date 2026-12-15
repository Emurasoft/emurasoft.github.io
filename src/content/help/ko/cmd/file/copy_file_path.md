# 경로로 복사 명령

## 요약

현재 파일에서 클립 보드로의 전체 경로를 복사합니다.

## 설명

파일의 전체 경로 이름을 복사하여 클립보드에 넣습니다. 문서가 제목 없음이면 이 명령을 선택할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **경로로 복사**
- [모든 명령](../tools/all_commands): **파일** \> **복사** \> **경로로 복사**
- 도구 모음: ![경로로 복사](../../images/copy_file_path.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COPY_FILE_PATH (4326)
```

## 매크로

### \[JavaScript\]

```javascript
document.CopyFullName();
```

### \[VBScript\]

```vbscript
document.CopyFullName
```
