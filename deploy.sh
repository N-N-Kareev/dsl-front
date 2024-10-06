set -e # exit on error
set -x # log

SERVER=dslfront@192.168.88.66

docker build -t dsl_front .
docker save -o dsl_front.tar dsl_front
rsync -avhz -P dsl_front.tar $SERVER:~/.
rm dsl_front.tar

ssh $SERVER docker load -i dsl_front.tar
ssh $SERVER docker stop dsl_front
ssh $SERVER docker rm dsl_front
ssh $SERVER docker run --name dsl_front --restart=always -d -p 8080:8080 dsl_front