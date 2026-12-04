# 파일 경로 이름 명령

## 요약

클립보드에 현재 파일의 전체 경로를 복사합니다.

## 설명

파일의 전체 경로 이름을 복사하여 클립보드에 붙여 넣습니다. 이 명령은 문서가 무제일 경우 선택되지 않습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **파일 경로 이름**
- [모든 명령](../tools/all_commands): **파일** \> **복사**
\> **파일 경로 이름**
- 도구 모음: 없음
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
