FROM quay.io/keycloak/keycloak:26.3.3

WORKDIR /opt/keycloak

EXPOSE 8080

ENTRYPOINT [ "/opt/keycloak/bin/kc.sh" ]

CMD [ "start-dev" ]

ENV KC_DB=postgres \
    KC_DB_URL=jdbc:postgresql://ep-long-mountain-adbutm0e-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channelBinding=require \
    KC_DB_USERNAME=neondb_owner \
    KC_DB_PASSWORD=npg_bOzwRA4YgHL1\
    KEYCLOAK_ADMIN=admin\
    KEYCLOAK_ADMIN_PASSWORD=admin1834