# scoreboard

Updated, basic concept is working now.

Lynx ports are in scoreboard/src/main/java/Main.java

lss files are in scoreboard/lss_files

html file is in web/index.html

Easiest way to run the java server is installing Intellij and importing the project.
You should be able to run Main.java from Intellij if you open the project, and then have Lynx open with scoreboards set up.
Edit index.html to set the ip address to look for Lynx broadcasts, you'll see it at the bottom of the file. I'm not familiar
enough with javascript to know best practice for how to implement everything, but you should get an idea of how to use the
incoming messages from java if you look at the script in index.html

### example outline of a body object
```javascript
{
	"header": {
		"title": "Boys 3000 Meter"
	},
	"results": [{
		"lane": 4,
		"bib": "1176",
		"name": "DeWitt",
		"team": "Jesuit",
		"mark": "9:23.1  "
	}, {
		"lane": 18,
		"bib": "1088",
		"name": "Phillips",
		"team": "Eureka",
		"mark": "9:18.3  "
	}],
	"trailer": {
		"heat": "Boys 3000 Meter",
		"wind": "nwi",
		"dist": "0"
	}
}
```
