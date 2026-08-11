# Robot Framework — Login Tests

## Prerequisites

- Python 3
- Robot Framework: `pip install robotframework robotframework-seleniumlibrary`
- Firefox + geckodriver

## Run

```powershell
python -m robot .
```

## Configure URLs

แก้ path ใน `resource.robot`:

```robot
${LOGIN URL}      file:///D:/path/to/qa-practice-lab/index.html
${WELCOME URL}    file:///D:/path/to/qa-practice-lab/dashboard.html
```
